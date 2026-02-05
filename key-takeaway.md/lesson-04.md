
# 1. Variable Scope

Phạm vi của biến là phạm vi mà biến có thể truy cập

Có 3 loại scope:

- `Block Scope` được khai báo trong cặp ngoặc nhọn
  - `var` Không bị giới hạn trong cặp ngoặc nhọn
  - `let/const` chỉ được sử dụng trong ngoặc nhọn
- `Function Scope` được khai báo trong Function
  - `var/let/const` chỉ được sử dụng trong Function
- `Global` được khai báo ngoài Block Scope và Function Scope
  - `var/let/const` được sử dụng ở bất cứ đâu

# 2. break And continue

`break` dùng để thoát vòng lặp

`continue` dùng để bỏ qua vòng lặp hiện tại và thực hiện vòng lặp tiếp theo

# 3. Advanced Condition

```
if (condition) {
 // code
} else{
 // code
}
```

Nếu thực hiện câu lệnh của `if` thì sẽ thực hiện câu lệnh của `else`

```
if (conditon) {
 // code
} else if (condition){
 // code
}
```

Nếu không thực hiện `if` thứ nhât thì sẽ kiểm tra tiếp có thực hiện `if` thứ hai không nếu không sẽ xử lí tiếp tục

# 4. Ternary Operator

Toán tử 3 ngôi là cách viết rút gọn của `if else`

`<condition> ? <Thực hiện khi True> : <Thưc hiện khi False>`

Có cũng có thể lồng các toán tử 3 ngôi vào nhau như `if else`

```
let score = 75;
let grade = score >= 90 ? "A" :
score >= 80 ? "B" :
score >= 70 ? "C" :
score >= 60 ? "D" : "F";
```

# 5. Advanced Loop

## 5.1 for...in

Dùng để duyệt qua các properties của 1 Object

```
// Với Object
const person = {
name: "John",
age: 30,
city: "Hanoi"
};
for (let key in person) {
console.log(key + ": " + person[key]);
}
// Output:
// name: John
// age: 30
// city: Hanoi
```

## 5.2 forEach

Là 1 function sẵn có của mảng dùng để duyệt qua từ phần tử của mảng

```
const numbers = [1, 2, 3, 4, 5];
numbers.forEach(function(value) {
console.log(value);
});
```

# 6. Utils Function

Có 2 loại Utils Function thường sử dụng

- Utils Function dùng cho String
- Utils Function dùng cho Array

## 6.1 String Utils

### 6.1.1 Trim

Dùng để bỏ khoảng trắng

- `trim()` Dùng để bỏ khoảng trắng 2 đầu
- `trimStart()` Dùng để bỏ khoảng trắng bên trái
- `trimEnd()` Dùng để bỏ khoảng trắng bên phải

```
let text = " Hello World ";

// trim() - bỏ khoảng trắng 2 đầu
console.log(text.trim());
// "Hello World"

// trimStart() - bỏ khoảng trắng bên trái
console.log(text.trimStart());
// "Hello World "

// trimEnd() - bỏ khoảng trắng bên phải
console.log(text.trimEnd());
// " Hello World"
```

### 6.1.2 Chuyển Đổi Hoa Thường

Dùng để chuyển đổi từ 1 chuỗi thành chuỗi chữ Hoa hay thành chuỗi chữ thường

- `toUpperCase()` Dùng để chuyển 1 chuỗi thành 1 chuỗi chữ Hoa
- `toLowerCase()` Dùng để chuyển 1 chuỗi thành 1 chuỗi chữ thường

```
let str = "JavaScript";

str.toUpperCase(); // "JAVASCRIPT";
str.toLowerCase(); // "javascript";
console.log(str.toUpperCase());
console.log(str.toLowerCase());
```

### 6.1.3 Includes

Dùng để kiểm tra chuỗi con trong hàm có trong chuỗi mẹ hay không

```
let text = "Hello World";
// Kiểm tra chuỗi có chứa chuỗi con không
console.log(text.includes("World"));
// true
console.log(text.includes("JavaScript"));
// false

// Phân biệt hoa thường
console.log(text.includes("world"));
// false

console.log(text.includes("Hello"));
// true
```

### 6.1.4 Split

Dùng để cắt chuỗi được phân cách bằng kí tự được truyền vào trong Hàm

Hàm trả ra 1 mảng chứa các chuỗi đã được cắt

```
let text = "Hello World JavaScript";
// Cắt chuỗi theo khoảng trắng
console.log(text.split(" "));
// ["Hello", "World", "JavaScript"]

// ------
let email = "user@gmail.com";

email.split("@");
// ["user", "gmail.com"]

let date = "2024-01-25";
date.split("-");
// ["2024", "01", "25"]
```

### 6.1.5 Replace

Dùng để thay thế 1 chuỗi con này bằng chuỗi con khác trong chuỗi mẹ

```
let text = "Hello World";

// Thay thế chuỗi con
console.log(text.replace("World","JavaScript"))
;
// "Hello JavaScript"
```

## 6.2 Array Utils

### 6.2.1 Add phần tử

Dùng để thêm phần tử vào mảng

- `push(<phần tử>)` Dùng để thêm phần tử vào cuối mảng
- `unshift(<phần tử>)` Dùng để thêm phần tử vào đầu mảng
- `splice(<vị trí>,0,<phần tử cần thêm vào>)` Dùng để thêm phần tử vào giữa màn mảng

```
let arr = [1, 2, 3];
// Thêm vào cuối - push()
arr.push(4);
console.log(arr);
// [1, 2, 3, 4]
// Thêm vào đầu - unshift()
arr.unshift(0);
console.log(arr);
// [0, 1, 2, 3, 4]
// Thêm vào giữa - splice(vị trí, 0, phần tử)
arr.splice(2, 0, 1.5);
console.log(arr);
// [0, 1, 1.5, 2, 3, 4]
```

### 6.2.2 Remove phần tử

Dùng để xoá phần tử khỏi mảng

- `pop()` Dùng để xoá 1 phần tử cuối khỏi mảng
- `shift()` Dùng để xoá 1 phần tử khỏi đầu mảng
- `splice(<vị trí>,<số phần tử cần xóa>)` Dùng để xoá các phần tử theo vị trí bất kì

```
let arr = [1, 2, 3, 4, 5];
// Xóa phần tử cuối - pop()
arr.pop();
console.log(arr);
// [1, 2, 3, 4]
// Xóa phần tử đầu - shift()
arr.shift();
console.log(arr);
// [2, 3, 4]
// Xóa phần tử ở vị trí bất kỳ - splice(vị trí,
số lượng)
arr.splice(1, 1);
// Xóa 1 phần tử tại vị trí index 1
console.log(arr);
// [2, 4]
```

### 6.2.3 Fine phần tử

Dùng để tìm các phần tử ứng với điều kiện được truyền vào

- `fine(<condition>)` Dùng để tìm ra 1 phần tử đầu tiên trong mảng phù hợp với điều kiện

- `filter(<condition>)` Dùng để tìm ra tất cả phần tử trong mảng phù hợp với điều kiện

```
const numbers = [5, 12, 8, 130, 44];
// find() - Trả về phần tử đầu tiên > 10
let first = numbers.find(num => num > 10);
console.log(first);
// 12
// filter() - Trả về tất cả phần tử > 10
let all = numbers.filter(num => num > 10);
console.log(all);
// [12, 130, 44]
```

### 6.2.4 Map

Dùng để tạo ra 1 mảng mới bằng cách áp dụng cách biến đổi lên từng phần tử.

Hàm sẽ trả về 1 mảng tương ứng

```
let numbers = [1, 2, 3, 4, 5];

// Nhân mỗi phần tử với 2
let doubled = numbers.map(num => num * 2);
console.log(doubled);
// [2, 4, 6, 8, 10]
```

### 6.2.5 Sort

Dùng để sắp xếp mảng

`sort((a, b) => a - b)` Nếu `a - b` thì sắp xếp tăng dần. Ngược lại thì tăng dần

```
let numbers = [40, 100, 1, 5, 25, 10];

// Sắp xếp tăng dần
numbers.sort((a, b) => a - b);
console.log(numbers);
// [1, 5, 10, 25, 40, 100]

// Sắp xếp giảm dần
numbers.sort((a, b) => b - a);
console.log(numbers);
// [100, 40, 25, 10, 5, 1]
```
