var e=`#include <iostream>
using namespace std;

class person {
    int job_id;

  public:
    person();
    ~person();
    void show();
};

// メンバ初期化子を使い，job_id を 42 で初期化するように
// コンストラクタを書き換えよう．
person::person() {
    cout << "コンストラクタ実行" << endl;
}

person::~person() {
    cout << "デストラクタ実行" << endl;
}

void person::show() {
    cout << job_id << endl;
}

int main() {
    person Alice;
    Alice.show();
    return 0;
}
`;export{e as default};