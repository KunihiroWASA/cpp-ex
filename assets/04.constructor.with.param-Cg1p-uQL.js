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

void person::show() {
    cout << job_id << endl;
}

int main() {
    person Alice(42);

    Alice.show();
    return 0;
}
`;export{e as default};