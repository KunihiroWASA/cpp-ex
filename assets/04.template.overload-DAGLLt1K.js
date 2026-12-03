var e=`#include <iostream>
using namespace std;

template <class T>
void show(T x) {
    cout << "template: " << x << '\\n';
}

void show(int x) {
    cout << "int: " << x << '\\n';
}

int main() {
    show(42);
    show(3.5);
    show('A');
}
`;export{e as default};