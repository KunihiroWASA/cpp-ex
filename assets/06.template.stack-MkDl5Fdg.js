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

template <class data_type>
void Stack<data_type>::push(data_type d) {
    if (tos >= SIZE) {
        cout << "サイズオーバー" << endl;
        return;
    }
    st[tos++] = d;
}
template <class data_type>
data_type Stack<data_type>::pop() {
    if (tos <= 0) {
        throw out_of_range("スタックは空");
    }
    return st[--tos];
}

int main() {
    Stack<int> s;
    s.push(100);
    cout << s.pop();
}
`;export{e as default};