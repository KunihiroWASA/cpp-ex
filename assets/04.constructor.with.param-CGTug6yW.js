var e=`#include <iostream>
using namespace std;

class person {
    int job_id;

  public:
    person(int num);
    void show();
};

person::person(int num) {
    cout << "コンストラクタ実行" << endl;
    job_id = num;
}

// メンバ関数 show を定義しよう

int main() {
    // 42 を引数として person 型の Alice を直接初期化しよう．

    Alice.show();
    return 0;
}
`;export{e as default};