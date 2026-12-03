var e=`#include <iostream>
using namespace std;

int main() {
    int i = 0;
    try  // {} 内部の監視
    {
        if (i == 0) {
            // エラーを投げる
            throw 100;
        }
        cout << 42 / i << endl;
    } catch (int x) {
        // エラーが起きたときの処理
        cout << "エラー捕獲" << endl;
        cout << x << endl;
        return 1;
    }

    return 0;
}
`;export{e as default};