var e=`#include <iostream>
int main() {
    int i, j;
    std::cout << "値を入力：";
    std::cin >> i >> j;
    /* 下記と同じ
    std::cin >> i;
    std::cin >> j;
    */
    std::cout << i << ", " << j;
    /* 下記と同じ
    std::cout << i;
    std::cout << ", ";
    std::cout << j;
    */
}`;export{e as default};