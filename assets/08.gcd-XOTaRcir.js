var e=`#include <iostream>

int gcd(int a, int b) {
    if (!b) {
        return a;
    }
    return gcd(b, a % b);
}

int main(void) {
    int a, b, c;
    std::cout << "2 つの整数を入力：";
    std::cin >> a >> b;

    c = gcd(a, b);

    std::cout << " 最大公約数は " << c << std::endl;

    return 0;
}`;export{e as default};