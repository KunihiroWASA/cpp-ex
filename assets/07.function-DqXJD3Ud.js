var e=`#include <iostream>
int squared(int x) {
    int y;
    y = x * x;
    return y;
}

int main() {
    int result = squared(2);
    std::cout << result << std::endl;
    return 0;
}
`;export{e as default};