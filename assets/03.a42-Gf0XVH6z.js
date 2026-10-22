var e=`#include <iostream>
using namespace std;

class person {
    int job_id;

  public:
    person();
    ~person();
    void show();
};

person::person() : job_id(42) {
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