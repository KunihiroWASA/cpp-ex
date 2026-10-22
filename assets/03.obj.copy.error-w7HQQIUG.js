var e=`#include <cstdlib>
#include <iostream>
using namespace std;
#define SIZE 10

class mystack {
    int *st;
    int tos;

  public:
    mystack();
    ~mystack();
    void push(int i);
    int pop();
};

mystack::mystack() {
    st = (int *)malloc(sizeof(int) * SIZE);
    if (!st) {
        cout << "メモリ割り当てエラー\\n";
        exit(1);
    }
    tos = 0;
}

mystack::~mystack() {
    free(st);
}

void mystack::push(int i) {
    if (tos == SIZE) {
        cout << "スタック満杯\\n";
        return;
    }
    st[tos++] = i;
}

int mystack::pop() {
    if (tos == 0) {
        cout << "スタックは空\\n";
        return 0;
    }
    return st[--tos];
}

int main() {
    mystack st1, st2;
    st2 = st1;  // ポインタ値だけがコピーされ，領域を共有してしまう
    st1.push(1); st1.push(2); st1.push(3);
    for (size_t i = 0; i < 3; i++) {
        cout << st1.pop() << " ";
    }
    cout << "\\n";

    for (size_t i = 0; i < 3; i++) {
        cout << st2.pop() << " ";
    }
    cout << "\\n";
    return 0; 
}
`;export{e as default};