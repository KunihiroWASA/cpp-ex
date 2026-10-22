var e=`#include <iostream>
using namespace std;

void show(int n) {
    cout << n << endl;
};
void show(double d) {
    cout << d << endl;
};

int main() {
    void (*func)(int);
    func = show;

    func(42);
    return 0;
}
`;export{e as default};