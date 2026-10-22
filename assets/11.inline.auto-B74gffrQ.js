var e=`#include <iostream>
using namespace std;

class samp {
    int i, j;

  public:
    samp(int a, int b);
    int divisible() {
        return !(i % j);
    }
};

samp::samp(int a, int b) {
    i = a;
    j = b;
}

int main() {
    samp obj1(10, 3);
    if (obj1.divisible()) {
        cout << "10 can be divided by 3. \\n";
    }
    return 0;
}`;export{e as default};