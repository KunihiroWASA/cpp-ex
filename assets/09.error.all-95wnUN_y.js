var e=`#include <iostream>
using namespace std;

void errorTest(int x) {
    try {
        if (x == 0) throw 1;
        if (x == 1) throw 'a';
        if (x == 2) throw 1.1;
    } catch (int i) {
        cout << "整数の例外捕捉！" << endl;
    } catch (...) {
        cout << "何らかのエラー！" << endl;
    }
}

int main() {
    errorTest(0);
    errorTest(1);
    errorTest(2);
    return 0;
}
`;export{e as default};