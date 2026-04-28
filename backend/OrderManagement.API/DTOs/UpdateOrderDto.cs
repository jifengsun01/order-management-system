using System.ComponentModel.DataAnnotations;
using OrderManagement.API.Models;

namespace OrderManagement.API.DTOs;

public class UpdateOrderDto
{
    [Required, MaxLength(200)]
    public string CustomerName { get; set; } = string.Empty;

    [Required]
    public OrderStatus Status { get; set; }
}
