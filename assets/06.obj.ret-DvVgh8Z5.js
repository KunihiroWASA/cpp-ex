var e=`#include <cstdlib>
#include <cstring>
#include <iostream>
using namespace std;

/*
    実行するときは，コンパイル＋実行の上にある
    「プログラムへの入力」に好きな文字列を記入しておくこと．
 */

class Str {
    char *s;

  public:
    Str() : s(nullptr) {}
    ~Str() {
        if (s) free(s);
        cout << "s 解放" << endl;
    }

    void show() {
        cout << s << endl;
    }
    void set(const char *str);
};

void Str::set(const char *str) {
    free(s);
    s = (char *)malloc(strlen(str) + 1);
    if (!s) {
        cout << "メモリ割り当て失敗" << endl;
        exit(1);
    }
    strcpy(s, str);
    // Visual Studio では下記を利用すること
    // strcpy_s(s, strlen(str) + 1, str);
}

Str input() {
    char s[80];
    Str str;
    cout << "文字列を入力";
    cin >> s;
    str.set(s);
    return str;
}

int main() {
    Str s;
    s = input();
    s.show();

    return 0;
}
`;export{e as default};