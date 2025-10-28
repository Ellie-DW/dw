import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { inventoryApi, salesApi } from '../../services/api';
import { formatCurrency, formatTime, getToday, getCurrentDateTime } from '../../utils/formatters';
import '../../styles/Admin.css';

const Sales = () => {
  const [breadList, setBreadList] = useState([]);
  const [formData, setFormData] = useState({
    breadId: 0,
    quantity: 1,
    price: 0,
    soldAt: getCurrentDateTime(),
  });
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [dailySales, setDailySales] = useState([]);
  const [showDailySales, setShowDailySales] = useState(false);

  useEffect(() => {
    loadBreadList();
  }, []);

  const loadBreadList = async () => {
    try {
      const response = await inventoryApi.getAll();
      setBreadList(response.data);
    } catch (error) {
      console.error('빵 목록 로드 실패:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.breadId || !formData.quantity || !formData.price || !formData.soldAt) {
      alert('모든 필드를 입력해주세요.');
      return;
    }

    try {
      await salesApi.create(formData);
      alert('매출이 성공적으로 등록되었습니다.');
      setFormData({ breadId: 0, quantity: 1, price: 0, soldAt: getCurrentDateTime() });
      loadBreadList();
    } catch (error) {
      console.error('매출 등록 실패:', error);
      alert(error.response?.data?.message || '매출 등록에 실패했습니다.');
    }
  };

  const loadDailySales = async () => {
    if (!selectedDate) {
      alert('날짜를 선택해주세요.');
      return;
    }

    try {
      const response = await salesApi.getDaily(selectedDate);
      setDailySales(response.data);
      setShowDailySales(true);
    } catch (error) {
      console.error('일별 매출 조회 실패:', error);
      alert('일별 매출 조회에 실패했습니다.');
    }
  };

  const getTotalSales = () => dailySales.reduce((sum, sale) => sum + (sale.totalPrice || 0), 0);
  const getTotalQuantity = () => dailySales.reduce((sum, sale) => sum + (sale.quantity || 0), 0);

  return (
    <AdminLayout>
      <div className="fade-in">
        <div className="row mb-4">
          <div className="col-12">
            <h2><i className="bi bi-cash-coin"></i> 매출 관리</h2>
            <p className="text-muted">매출을 등록하고 조회하세요</p>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="card">
              <div className="card-header bg-success text-white">
                <h5 className="mb-0"><i className="bi bi-plus-circle"></i> 매출 등록</h5>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="breadId" className="form-label">빵 선택 *</label>
                    <select
                      className="form-select"
                      id="breadId"
                      value={formData.breadId}
                      onChange={(e) => setFormData({ ...formData, breadId: parseInt(e.target.value) })}
                      required
                    >
                      <option value="">빵을 선택하세요</option>
                      {breadList.map((bread) => (
                        <option key={bread.breadId} value={bread.breadId}>
                          {bread.breadName} (재고: {bread.quantity}개)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="quantity" className="form-label">판매 수량 *</label>
                    <input
                      type="number"
                      className="form-control"
                      id="quantity"
                      min="1"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="price" className="form-label">판매 가격 *</label>
                    <input
                      type="number"
                      className="form-control"
                      id="price"
                      min="0"
                      step="100"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="soldAt" className="form-label">판매 일시 *</label>
                    <input
                      type="datetime-local"
                      className="form-control"
                      id="soldAt"
                      value={formData.soldAt}
                      onChange={(e) => setFormData({ ...formData, soldAt: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-success w-100">
                    <i className="bi bi-check-circle"></i> 등록하기
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card">
              <div className="card-header bg-info text-white">
                <h5 className="mb-0"><i className="bi bi-calendar-check"></i> 일별 매출 조회</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="salesDate" className="form-label">날짜 선택</label>
                  <input
                    type="date"
                    className="form-control"
                    id="salesDate"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
                <button className="btn btn-info w-100 mb-3" onClick={loadDailySales}>
                  <i className="bi bi-search"></i> 조회하기
                </button>

                {showDailySales && (
                  <div>
                    {dailySales.length === 0 ? (
                      <div className="alert alert-warning">
                        <i className="bi bi-info-circle"></i> {selectedDate}에 매출 기록이 없습니다.
                      </div>
                    ) : (
                      <>
                        <div className="alert alert-success mb-3">
                          <h5><i className="bi bi-calendar-check"></i> {selectedDate}</h5>
                          <div className="row mt-3">
                            <div className="col-6">
                              <strong>총 매출:</strong> {formatCurrency(getTotalSales())}
                            </div>
                            <div className="col-6">
                              <strong>총 판매량:</strong> {getTotalQuantity()}개
                            </div>
                          </div>
                        </div>
                        <div className="table-responsive">
                          <table className="table table-sm">
                            <thead className="table-light">
                              <tr>
                                <th>빵 이름</th>
                                <th>수량</th>
                                <th>판매액</th>
                                <th>시간</th>
                              </tr>
                            </thead>
                            <tbody>
                              {dailySales.map((sale) => (
                                <tr key={sale.id}>
                                  <td>{sale.breadName}</td>
                                  <td>{sale.quantity}개</td>
                                  <td>{formatCurrency(sale.totalPrice)}</td>
                                  <td>{formatTime(sale.soldAt)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {!showDailySales && (
                  <p className="text-muted text-center">날짜를 선택하고 조회하세요</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Sales;

