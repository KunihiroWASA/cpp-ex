var e=`#include <iostream>
using namespace std; 

int compare(int x, int y = 42) {
    if (x > y) {
        return x;
    }
    return y;
}

int main() {
    cout << compare(10) << endl; 
    cout << compare(50) << endl; 
    cout << compare(10, 30) << endl; 
    return 0;
}
`;export{e as default};