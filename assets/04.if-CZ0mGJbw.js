var e=`#include<iostream>
int main() {
    int x;

    std::cin >> x;

    if (x % 2 == 0) {
        std::cout << "偶数" << std::endl;
    } else {
        std::cout << "奇数" << std::endl;
    }

}`;export{e as default};