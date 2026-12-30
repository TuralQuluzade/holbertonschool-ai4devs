def calculate_ratio(total, count):
    if total < 0:
        return 0
    if not isinstance(total, (int, float)):
        return 0
    ratio = total / count
    return ratio


numbers = [10, 20, 30]
empty_count = 0
total_sum = sum(numbers)
result = calculate_ratio(total_sum, empty_count)
print("Ratio:", result)
