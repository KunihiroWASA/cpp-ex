var e=`#include <iostream>
#include <memory>
using namespace std;

class myclass {
    int a;

  public:
    myclass(int n) {
        a = n;
    }
    ~myclass() {
        cout << "デストラクタ！" << endl;
    }
    int get_a() {
        return a;
    }
};

int main() {
    unique_ptr<myclass> p = make_unique<myclass>(42);
    cout << p->get_a() << endl;

    return 0;
}
`;export{e as default};