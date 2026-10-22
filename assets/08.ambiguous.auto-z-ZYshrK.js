var e=`#include <iostream>
using namespace std;
void f(float n);
void f(double n);

int main() {
    float x = 10;
    double y = 10;

    f(x);
    f(y);
    f(10);  // 10 の型は？

    return 0;
}`;export{e as default};