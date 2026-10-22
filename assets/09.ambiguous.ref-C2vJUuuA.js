var e=`#include <iostream>
using namespace std;
void g(int n);
void g(int &n);

int main() {
    int n = 100;

    g(n);
    return 0;
}`;export{e as default};