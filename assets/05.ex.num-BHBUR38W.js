var e=`#include <iostream>
#include <string>
using namespace std;

class num {
  protected:
    int val;

  public:
    num(int n) : val(n){};
    virtual ~num() = default;
    virtual string getStr() = 0;
};
class numbin : public num {
  public:
    numbin(int n) : num(n){};
    string getStr() override {
        string str;
        int n = val;
        while (n > 0) {
            if (n % 2 == 0) {
                str = "0" + str;
            } else {
                str = "1" + str;
            }
            n /= 2;
        }
        return str;
    }
};

class numhex : public num {
  public:
    numhex(int n) : num(n){};
    string getStr() override {
        string str;
        int n = val;
        while (n > 0) {
            int t = n % 16;
            char c;
            if (t < 10) {
                c = '0' + t;
            } else {
                c = 'A' + t - 10;
            }

            str = c + str;
            n /= 16;
        }
        return str;
    }
};

// 下記の main 関数は編集しなくても良い．
int main() {
    num* n_ptr;
    numbin b(42);
    numhex h(42);

    n_ptr = &b;
    cout << n_ptr->getStr() << endl;
    // 上の出力は 101010

    n_ptr = &h;
    cout << n_ptr->getStr() << endl;
    // 上の出力は 2A
}
`;export{e as default};