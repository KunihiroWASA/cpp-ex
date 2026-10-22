var e=`#include <iostream>

int main() {
    const double pi = 3.1415;
    pi = 3;  // コンパイルエラー！
    return 0;
}
`;export{e as default};