var e=`#include <cstdlib>
#include <cstring>
#include <iostream>
using namespace std;

class mystring {
    char *p;
    int length;

  public:
    mystring(char *str);
    ~mystring();
    void show();
};
mystring::mystring(char *str) {
    length = strlen(str);
    p = (char *)malloc(length + 1);
    if (!p) {
        cerr << "メモリ割り当てエラー";
        exit(1);
    }
    strcpy(p, str);
}

mystring::~mystring() {
    free(p);
}

void mystring::show() {
    cout << p << endl;
}

int main() {
    char hw[] = "Hello world!";
    mystring str(hw);
    str.show();
    return 0;
}`;export{e as default};