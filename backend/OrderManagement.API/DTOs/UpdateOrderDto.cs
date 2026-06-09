using System.ComponentModel.DataAnnotations;
using OrderManagement.API.Models;

namespace OrderManagement.API.DTOs;

public class UpdateOrderDto
{
    [Required, MaxLength(200)]
    public string CustomerName { get; set; } = string.Empty;

    [Required]
    public OrderStatus Status { get; set; }

    public List<UpdateOrderItemDto> Items { get; set; } = [];
}

public class UpdateOrderItemDto
{
    [Required, MaxLength(200)]
    public string ProductName { get; set; } = string.Empty;

    [Range(1, int.MaxValue)]
    public int Quantity { get; set; }

    [Range(0, double.MaxValue)]
    public decimal UnitPrice { get; set; }
}
