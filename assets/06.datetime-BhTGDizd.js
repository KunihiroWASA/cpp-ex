var e=`#include <iostream>
using namespace std;

class DateTime {
    // 頑張って実装しよう！
    // 結構大変です．
};


int main() {
    DateTime d1(2023, 11, 30);
    DateTime d2;

    d1.print();
    d2 = d1 + 50;
    d2.print();

    return 0;
}
`;export{e as default};