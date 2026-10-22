var e=`#include <iostream>
#include <string>
using namespace std;

int main() {
    string hw("Hello world!");
    string jpn("Japan");

    // 文字列の挿入．
    // 添字6の位置へ挿入．
    hw.insert(6, jpn);
    cout << hw << endl;

    // 文字列の削除．
    // 添字11から5文字分．
    hw.erase(11, 5);
    cout << hw << endl;

    // 文字列の置換．
    // 添字6から5文字分を Nippon に
    hw.replace(6, 5, "Nippon");
    cout << hw << endl;
    return 0;
}
`;export{e as default};