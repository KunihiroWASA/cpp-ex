var e=`#include <iostream>
// 次の宣言を書くと，
// std:: を省略できる．
using namespace std;

// person の宣言
class person {
    int job_id;
  public:
    void set_job(int num);
    int get_job();
};

// person のメンバ関数 set_job の定義
void person::set_job(int num) {
    job_id = num;
}

// person のメンバ関数 get_job の定義
int person::get_job() {
    return job_id;
}

// 以下は編集不要 main 関数
int main() {
    person Alice, Bob;
    Alice.set_job(10);
    Bob.set_job(99);
    // 非公開の場合，メンバ以外から
    // アクセスできない．
    // Alice.job_id = 100;

    cout << Alice.get_job() << endl;
    cout << Bob.get_job() << endl;
    return 0;
}`;export{e as default};