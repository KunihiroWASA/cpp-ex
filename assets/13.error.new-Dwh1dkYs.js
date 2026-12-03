var e=`#include <cstdlib>
#include <iostream>
#include <new>
using namespace std;

int main() {
    int* p;
    try {
        p = new int;
    } catch (const std::bad_alloc& e) {
        cout << "メモリ確保エラー" << endl;
        exit(1);
    }
    delete p;

    return 0;
}
`;export{e as default};