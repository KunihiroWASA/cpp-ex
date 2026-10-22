var e=`#include <iostream>
using namespace std;

int &f(int &x) {
    return x;
}

int main() {
    int x;
    f(x) = 100;
    // この仕組みを説明できると完璧
    cout << x << "\\n";
    return 0;
}`;export{e as default};