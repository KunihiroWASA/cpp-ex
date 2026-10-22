var e=`#include <iostream>
#include <typeinfo>
using namespace std;

int main() {
    auto i = 10;
    if (typeid(i) == typeid(int)) {
        cout << "i の型は int と一致" << endl;
    }
}`;export{e as default};