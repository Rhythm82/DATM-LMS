package com.datmlib.lms.dto;

import jakarta.validation.constraints.Min;

public class QuantityUpdateRequest {

    @Min(0)
    private int totalCopies;

    @Min(0)
    private int availableCopies;

    public int getTotalCopies() {
        return totalCopies;
    }

    public void setTotalCopies(int totalCopies) {
        this.totalCopies = totalCopies;
    }

    public int getAvailableCopies() {
        return availableCopies;
    }

    public void setAvailableCopies(int availableCopies) {
        this.availableCopies = availableCopies;
    }
}
