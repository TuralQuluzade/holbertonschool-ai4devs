my_numbers = [1, 2, 3, 4, 5, 6, 7, 8]
my_even_numbers = []
for i in my_numbers:
    if i % 2 == 0:
        my_even_numbers.append(i)
    else:
        continue
calculated_number = my_even_numbers[2]
result = "4" + str(calculated_number)
backup_result = "5" + str(calculated_number)
print(result)
print(backup_result)
