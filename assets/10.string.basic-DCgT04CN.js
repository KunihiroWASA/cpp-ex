var e=`#include <iostream>
#include <string>
using namespace std;

int main() {
    string str1("one");
    string str2("One");
    string str3;

    // 文字列の代入
    str3 = str1;

    // 文字列の連結
    cout << str1 + str2 << endl;

    // 文字列の比較
    // 文字列を辞書式に比較する
    cout << (str1 < str2) << endl;

    // 文字列を標準入力から受け取る
    cin >> str3;
    cout << str3;
    return 0;
}
`;export{e as default};