var e=`#include <iostream>
#include <stdexcept>
using namespace std;

#define SIZE 100

template <class data_type>
class Stack {
    data_type st[SIZE];
    int tos;

  public:
    Stack() : tos(0) {}
    void push(data_type d);
    data_type pop();
};

// 汎用クラスにおけるメンバ関数を実装しよう．

int main() {
    Stack<int> s;
    s.push(100);
    cout << s.pop();
}
`;export{e as default};