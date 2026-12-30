def calculate_ratio(total, count):
    if total < 0:
        return 0
    ratio = total / count
    return ratio


numbers = [10, 20, 30]
empty_count = 0
result = calculate_ratio(sum(numbers), empty_count)
print("Ratio:", result)