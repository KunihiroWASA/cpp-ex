var e=`#include <iostream>
using namespace std;
#define SIZE 100

class mystack {
    int st[SIZE];
    int tos;

  public:
    mystack();
    void push(int i);
    int pop();
};

// メンバ関数を実装しよう．

int main() {
    mystack st1, st2;
    st1.push(1);
    st1.push(2);
    st1.push(3);

    st2 = st1;
    for (size_t i = 0; i < 3; i++) {
        cout << st1.pop() << " ";
    }
    cout << "\\n";
    for (size_t i = 0; i < 3; i++) {
        cout << st2.pop() << " ";
    }
    cout << "\\n";
}`;export{e as default};