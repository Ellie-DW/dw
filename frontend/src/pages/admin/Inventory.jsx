import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { inventoryApi } from '../../services/api';
import { formatDate } from '../../utils/formatters';
import '../../styles/Admin.css';

const Inventory = () => {
  const [loading, setLoading] = useState(true);
  const [inventory, setInventory] = useState([]);
  const [filteredInventory, setFilteredInventory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [formData, setFormData] = useState({ quantity: 0, minStockLevel: 0 });

  useEffect(() => {
    loadInventory();
  }, []);

  useEffect(() => {
    filterInventory();
  }, [searchTerm, inventory]);

  const loadInventory = async () => {
    try {
      setLoading(true);
      const response = await inventoryApi.getAll();
      setInventory(response.data);
      setFilteredInventory(response.data);
    } catch (error) {
      console.error('재고 데이터 로드 실패:', error);
      alert('재고 데이터를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const filterInventory = () => {
    if (!searchTerm) {
      setFilteredInventory(inventory);
      return;
    }
    const filtered = inventory.filter((item) =>
      item.breadName.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredInventory(filtered);
  };

  const openUpdateModal = (item) => {
    setSelectedItem(item);
    setFormData({ quantity: item.quantity, minStockLevel: item.minStockLevel });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
    setFormData({ quantity: 0, minStockLevel: 0 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedItem) return;

    try {
      await inventoryApi.update(selectedItem.id, formData);
      alert('재고가 성공적으로 업데이트되었습니다.');
      closeModal();
      loadInventory();
    } catch (error) {
      console.error('재고 업데이트 실패:', error);
      alert('재고 업데이트에 실패했습니다.');
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <LoadingSpinner />
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="fade-in">
        <div className="row mb-4">
          <div className="col-12">
            <h2><i className="bi bi-box-seam"></i> 재고 관리</h2>
            <p className="text-muted">빵 재고를 조회하고 관리하세요</p>
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-search"></i></span>
              <input
                type="text"
                className="form-control"
                placeholder="빵 이름으로 검색..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-6 text-end">
            <button className="btn btn-primary" onClick={loadInventory}>
              <i className="bi bi-arrow-clockwise"></i> 새로고침
            </button>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>빵 이름</th>
                    <th>현재 재고</th>
                    <th>최소 재고</th>
                    <th>상태</th>
                    <th>마지막 입고일</th>
                    <th>관리</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInventory.length === 0 ? (
                    <tr>
                      <td colSpan={7}>
                        <EmptyState icon="bi-inbox" message="재고 데이터가 없습니다." />
                      </td>
                    </tr>
                  ) : (
                    filteredInventory.map((item) => (
                      <tr key={item.id}>
                        <td>{item.id}</td>
                        <td><strong>{item.breadName}</strong></td>
                        <td>
                          <span className={`badge ${item.isLowStock ? 'bg-danger' : 'bg-primary'}`}>
                            {item.quantity}개
                          </span>
                        </td>
                        <td>{item.minStockLevel}개</td>
                        <td>
                          {item.isLowStock ? (
                            <span className="badge bg-danger">
                              <i className="bi bi-exclamation-circle"></i> 부족
                            </span>
                          ) : (
                            <span className="badge bg-success">
                              <i className="bi bi-check-circle"></i> 충분
                            </span>
                          )}
                        </td>
                        <td>{formatDate(item.lastRestockedAt)}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => openUpdateModal(item)}
                          >
                            <i className="bi bi-pencil"></i> 수정
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {showModal && (
          <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">재고 업데이트</h5>
                  <button type="button" className="btn-close" onClick={closeModal}></button>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label">빵 이름</label>
                      <input type="text" className="form-control" value={selectedItem?.breadName || ''} readOnly />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="quantity" className="form-label">재고 수량 *</label>
                      <input
                        type="number"
                        className="form-control"
                        id="quantity"
                        min="0"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="minStockLevel" className="form-label">최소 재고 수준 *</label>
                      <input
                        type="number"
                        className="form-control"
                        id="minStockLevel"
                        min="0"
                        value={formData.minStockLevel}
                        onChange={(e) => setFormData({ ...formData, minStockLevel: parseInt(e.target.value) || 0 })}
                        required
                      />
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" onClick={closeModal}>취소</button>
                    <button type="submit" className="btn btn-primary">저장</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Inventory;

