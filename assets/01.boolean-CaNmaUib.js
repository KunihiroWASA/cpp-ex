var e=`#include <iostream>
using namespace std; 

bool isEven(int n) {
    if (n% 2 == 0) {
        return true; 
    } 
    return false;
}

int main() {
    int x; 
    cout << "整数を入力してください" << endl;
    cin >> x; 
    cout << endl;
    if (isEven(x)) {
        cout << x << "は偶数．" << endl;
    } else {
        cout << x << "は奇数．" << endl;
    }

    return 0;
}`;export{e as default};