var e=`#include <iostream>
using namespace std;

class myclass {
    int a;

  public:
    myclass(int n) {
        cout << "コンストラクタ！" << endl;
        a = n;
    }
    ~myclass() {
        cout << "デストラクタ！" << endl;
    }
    int get_a() const {
        return a;
    }
};

void f(const myclass &a) {
    cout << a.get_a() << endl;
}

void g(myclass a) {
    cout << a.get_a() << endl;
}

int main() {
    myclass c(42);
    // f(c);
    // g(c);
    return 0;
}
`;export{e as default};