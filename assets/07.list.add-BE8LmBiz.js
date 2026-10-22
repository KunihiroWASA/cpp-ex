var e=`#include <iostream>
#include <list>  // list を使うため
using namespace std;

int main() {
    list<int> lst;  // 初期化
    lst.push_back(10);
    lst.push_front(42);

    list<int>::iterator itr;
    itr = lst.begin();

    while (itr != lst.end()) {
        cout << *itr << " ";
        itr++;
    }
    cout << endl;

    lst.pop_front();
    cout << "今の要素数：";
    cout << lst.size() << endl;
    return 0;
}`;export{e as default};