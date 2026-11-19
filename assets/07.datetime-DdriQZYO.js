var e=`#include <iostream>
using namespace std;

// 有効なグレゴリオ暦の日付を扱う。計算結果も西暦1年以降とする。
class DateTime {
    // 年・月・日を記録し、コンストラクタと print() を定義しよう。
    // 日付 + 日数、日付 - 日数の結果を新しい日付として返そう。
    // 月をまたぐときは、閏年の2月の日数にも注意しよう。
};

int main() {
    DateTime d1(2023, 11, 10);
    DateTime d2 = d1 + 51;
    d2.print();         // 2023/12/31
    (d2 - 51).print();  // 2023/11/10
    return 0;
}
`;export{e as default};