var e=`#include <iostream>

class myclass {
    int n;

  public:
    myclass() { n = 41; }
    void inc() { n++; }
    void show() const {
        std::cout << n << std::endl;
        // n++;    // メンバ変数の変更はエラー
        // inc();  // 非 const 関数は呼べない
    }
};

void show_value(const myclass &obj) {
    obj.show();
}

int main() {
    myclass obj;
    show_value(obj);
    return 0;
}
`;export{e as default};