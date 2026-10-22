var e=`#include <iostream>
using namespace std;

class myclass {
    int a;

  public:
    myclass(int i) {
        a = i;
        cout << "コンストラクタ！" << endl;
    };
    ~myclass() {
        cout << "デストラクタ！" << endl;
    }
    int get_a() {
        return a;
    }
};

void show(myclass x) {
    cout << x.get_a() << endl;
}

int main() {
    myclass obj(42);
    show(obj);
    return 0;
}`;export{e as default};