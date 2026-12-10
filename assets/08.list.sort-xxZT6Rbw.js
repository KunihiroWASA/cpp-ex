var e=`#include <cstdlib>
#include <ctime>
#include <iostream>
#include <list>
using namespace std;

void show(const char* msg, list<int>& lst) {
    cout << msg;
    for (int value : lst) {
        cout << value << " ";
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
    show("ソート前：", lst);
    lst.sort();
    show("ソート後：", lst);
    return 0;
}
`;export{e as default};