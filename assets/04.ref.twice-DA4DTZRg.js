var e=`#include<iostream>
using namespace std; 

void twice(int &n) {
    n = n * 2;
}

int main() {
    int x = 21;
    twice(x);
    cout << x << endl; // 出力は 42 になるはず！
    return 0;
}`;export{e as default};