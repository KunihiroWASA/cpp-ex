var e=`#include <iostream>
using namespace std;

int main() {
    int i = 0;

    try  // {} 内部の監視
    {
        if (i == 0) {
            throw 0;
        } else if (i < 0) {
            throw "i > 0 にしてください";
        }
        cout << 42 / i << endl;
    } catch (int x) {
        cout << "エラー捕獲" << endl;
    } catch (const char *str) {
        cout << str;
    }

    return 0;
}`;export{e as default};