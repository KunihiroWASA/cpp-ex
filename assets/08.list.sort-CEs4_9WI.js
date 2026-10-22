var e=`#include <cstdlib>
#include <ctime>
#include <iostream>
#include <list>
using namespace std;

void show(list<int>& lst) {
    list<int>::iterator itr;
    itr = lst.begin();
    while (itr != lst.end()) {
        cout << *itr << " ";
        itr++;
    }
    cout << endl;
}

int main() {
    // 乱数系列の変更
    srand((unsigned int)time(NULL));

    list<int> lst;
    for (size_t i = 0; i < 10; i++) {
        lst.push_back(rand() % 100);
    }
    cout << " ソート前：";
    show(lst);
    lst.sort();
    cout << " ソート後：";
    show(lst);
    return 0;
}
`;export{e as default};