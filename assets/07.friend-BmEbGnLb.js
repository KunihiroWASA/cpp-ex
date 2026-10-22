var e=`#include <iostream>
using namespace std;

class myclass {
    int n, d;

  public:
    myclass(int a, int b) {
        n = a;
        d = b;
    }
    friend bool isfactor(myclass obj);
};

bool isfactor(myclass obj) {
    return (obj.n % obj.d) == 0;
}

int main() {
    myclass obj(6, 2);
    if (isfactor(obj)) {
        cout << "2 は 6 の因数" << endl;
    } else {
        cout << "2 は 6 の因数でない" << endl;
    }

    return 0;
}
`;export{e as default};