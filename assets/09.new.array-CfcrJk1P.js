var e=`#include <iostream>
using namespace std;

int main() {
    int* p;
    p = new int[10];

    for (int i = 0; i < 10; i++) {
        p[i] = i;
        cout << "p[i] = " << p[i] << "\\n";
    }
    delete[] p;
    return 0;
}`;export{e as default};