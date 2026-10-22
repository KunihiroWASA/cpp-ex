var e=`#include <iostream>
using namespace std;

class person {
    int job_id;

  public:
    person();
    ~person();
    void show();
};

// コンストラクタ関数とデストラクタ関数をここに書こう．

void person::show() {
    cout << job_id << endl;
}

int main() {
    person Alice;
    Alice.show();
    return 0;
}`;export{e as default};