var e=`#include <iostream>
using namespace std;

void myprint(int x) {
    std::cout << x << std::endl;
};
void myprint(const char* str) {
    std::cout << str << std::endl;
};

int main() {
    int n = 42;
    const char *str = "hello";

    myprint(n);
    myprint(str);
    return 0;
}
`;export{e as default};