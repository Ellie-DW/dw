package com.ddbb.dto;

import com.ddbb.entity.Inventory;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InventoryResponse {
    private Long id;
    private Long breadId;
    private String breadName;
    private Integer quantity;
    private Integer minStockLevel;
    private Boolean isLowStock;
    private LocalDateTime lastRestockedAt;
    private LocalDateTime updatedAt;
    
    public static InventoryResponse from(Inventory inventory) {
        return InventoryResponse.builder()
                .id(inventory.getId())
                .breadId(inventory.getBread().getId())
                .breadName(inventory.getBread().getName())
                .quantity(inventory.getQuantity())
                .minStockLevel(inventory.getMinStockLevel())
                .isLowStock(inventory.getMinStockLevel() != null && inventory.getQuantity() <= inventory.getMinStockLevel())
                .lastRestockedAt(inventory.getLastRestockedAt())
                .updatedAt(inventory.getUpdatedAt())
                .build();
    }
}

