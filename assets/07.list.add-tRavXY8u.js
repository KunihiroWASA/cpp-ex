var e=`#include <iostream>
#include <list>  // list を使うため
using namespace std;

int main() {
    list<int> lst;  // 初期化
    lst.push_back(10);
    lst.push_front(42);

    for (int value : lst) {
        cout << value << " ";
    }
    cout << endl;

    lst.pop_front();
    cout << "今の要素数：";
    cout << lst.size() << endl;
    return 0;
}`;export{e as default};