var e=`#include <iostream>

int apple(int y) {

    std::cout << y * 30 << std::endl;

    return 0;
}

int main(int argc, char const *argv[]) {
    int x; 
    std::cin >> x;
    apple(x);
    return 0;
}
`;export{e as default};