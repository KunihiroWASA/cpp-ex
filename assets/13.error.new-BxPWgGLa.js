var e=`#include <cstdlib>
#include <iostream>
#include <new>
using namespace std;

int main() {
    int *p = (int*) malloc(sizeof(int));
    if (!p) {
        cout << "メモリ確保エラー" << endl;
        exit(1);
    }
    free(p);

    return 0;
}
`;export{e as default};