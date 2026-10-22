var e=`#include <iostream>
namespace NS {
    int i;
}

int main() {
    int i = 10;
    NS::i = 42;
    std::cout << NS::i;
    return 0;
}`;export{e as default};