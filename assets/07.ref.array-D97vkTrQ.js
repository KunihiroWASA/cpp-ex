var e=`#include <cstdlib>
#include <iostream>
using namespace std;

class String {
    int length;
    char *str;

  public:
    String(int n) {
        str = new char[n];
        length = n;
    }
    ~String() {
        delete[] str;
    }
    char &put(int i) {
        if (i < 0 or length - 1 < i) {
            cout << "範囲外！" << endl;
            exit(1);
        }
        return str[i];
    }
    char get(int i) const {
        if (i < 0 or length - 1 < i) {
            cout << "範囲外！" << endl;
            exit(1);
        }
        return str[i];
    }
};

int main() {
    String str(3);
    str.put(0) = 'H';
    str.put(1) = 'i';
    str.put(2) = '!';

    for (int i = 0; i < 3; i++) {
        cout << str.get(i);
    }
    return 0;
}
`;export{e as default};